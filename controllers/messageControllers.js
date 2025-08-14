const Message = require('../models/messageModel');

// GET todas mensagens
exports.getMessages = async (req, res) => {
    const messages = await Message.find().sort({ timestamp: -1 });
    res.json(messages);
};

// POST nova mensagem
exports.createMessage = async (req, res) => {
    const { sender, text } = req.body;
    const message = new Message({ sender, text });
    await message.save();
    res.status(201).json(message);
};

