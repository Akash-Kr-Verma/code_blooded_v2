const crypto = require("crypto");
const { verifyMessage } = require("ethers");
const jwt = require("jsonwebtoken");
const User = require("../models/User.js");
const Nonce = require("../models/Nonce.js");

// Endpoints match your exact current routing signatures

// POST: /api/auth/signup
exports.signup = async (req, res) => {
    try {
        const { email, walletAddress } = req.body;
        if (!email || !walletAddress) {
            return res.status(400).json({ message: "Missing required registration parameters." });
        }

        const cleanAddress = walletAddress.toLowerCase();
        const existingUser = await User.findOne({ where: { wallet_address: cleanAddress } });

        if (existingUser) {
            return res.status(400).json({ message: "Wallet already registered." });
        }

        const user = await User.create({ email, wallet_address: cleanAddress });
        const rawNonce = crypto.randomBytes(16).toString("hex");
        await Nonce.create({ nonce: rawNonce, userId: user.id });

        res.status(201).json({ nonce: `Login nonce: ${rawNonce}` });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// POST: /api/auth/login
exports.login = async (req, res) => {
    try {
        const { walletAddress } = req.body;
        if (!walletAddress) {
            return res.status(400).json({ message: "Wallet address parameter required." });
        }

        const cleanAddress = walletAddress.toLowerCase();
        const user = await User.findOne({ where: { wallet_address: cleanAddress } });

        if (!user) {
            return res.status(400).json({ message: "User profile does not exist." });
        }

        // Clean out any stale nonces for this specific user before making a new one
        await Nonce.destroy({ where: { userId: user.id } });

        const rawNonce = crypto.randomBytes(16).toString("hex");
        await Nonce.create({ nonce: rawNonce, userId: user.id });

        res.status(200).json({ message: `Login nonce: ${rawNonce}` });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// POST: /api/auth/verify
exports.verify = async (req, res) => {
    try {
        const { walletAddress, signature } = req.body;
        if (!walletAddress || !signature) {
            return res.status(400).json({ message: "Missing signature parameters." });
        }

        const cleanAddress = walletAddress.toLowerCase();
        const user = await User.findOne({
            where: { wallet_address: cleanAddress },
            include: [{ model: Nonce, as: "Nonce" }]
        });

        if (!user || !user.Nonce) {
            return res.status(400).json({ message: "Active login challenge session expired or not found." });
        }

        // Exact string format reconstruction matching the signed payload string
        const expectedMessage = `Login nonce: ${user.Nonce.nonce}`;
        const recoveredAddress = verifyMessage(expectedMessage, signature).toLowerCase();

        if (recoveredAddress !== cleanAddress) {
            return res.status(401).json({ message: "Cryptographic signature validation failed." });
        }

        // Complete the registration state if they were temporary
        if (user.temp) {
            user.temp = false;
            await user.save();
        }

        // Consume the nonce so it can never be re-used (replays security shield)
        await user.Nonce.destroy();

        // Sign a clean JWT payload containing user metadata
        const token = jwt.sign(
            { id: user.id, wallet: user.wallet_address },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.status(200).json({ token: token });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET: /api/auth/me
exports.getMe = async (req, res) => {
    res.status(200).json({ status: 'success', data: req.user });
};

// POST: /api/auth/privy-sync
exports.privySync = async (req, res) => {
    try {
        const { privy_token, privy_user } = req.body;
        if (!privy_token || !privy_user) {
            return res.status(400).json({ status: "error", message: "Missing privy_token or privy_user payload" });
        }

        // Trusting the frontend's authenticated privy_user payload for the hackathon demo
        // In production, you would verify the JWT using @privy-io/server-auth
        const email = privy_user?.email?.address || null;
        
        let walletAddress = privy_user?.wallet?.address || privy_user?.id || crypto.randomBytes(20).toString("hex");
        walletAddress = walletAddress.toLowerCase();

        let user = await User.findOne({ where: { wallet_address: walletAddress } });

        if (!user) {
            user = await User.create({ email, wallet_address: walletAddress });
        }

        const access_token = jwt.sign(
            { id: user.id, wallet: user.wallet_address },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );
        const refresh_token = jwt.sign(
            { id: user.id, wallet: user.wallet_address },
            process.env.JWT_SECRET,
            { expiresIn: "30d" }
        );

        res.status(200).json({
            status: "success",
            data: {
                access_token,
                refresh_token,
                user: { id: user.id, email: user.email, wallet_address: user.wallet_address }
            }
        });
    } catch (error) {
        console.error("❌ PRIVY SYNC ERROR:", error);
        res.status(500).json({ status: "error", message: error.message });
    }
};

// POST: /api/auth/refresh
exports.refresh = async (req, res) => {
    try {
        const { refresh_token } = req.body;
        if (!refresh_token) {
            return res.status(401).json({ status: "error", message: "No refresh token provided" });
        }

        const decoded = jwt.verify(refresh_token, process.env.JWT_SECRET);
        const user = await User.findByPk(decoded.id);

        if (!user) {
            return res.status(401).json({ status: "error", message: "User not found" });
        }

        const new_access_token = jwt.sign(
            { id: user.id, wallet: user.wallet_address },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );
        const new_refresh_token = jwt.sign(
            { id: user.id, wallet: user.wallet_address },
            process.env.JWT_SECRET,
            { expiresIn: "30d" }
        );

        res.status(200).json({
            status: "success",
            data: {
                access_token: new_access_token,
                refresh_token: new_refresh_token
            }
        });
    } catch (error) {
        res.status(401).json({ status: "error", message: "Invalid refresh token" });
    }
};