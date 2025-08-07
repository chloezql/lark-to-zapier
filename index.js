const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());

app.post('/lark-to-zapier', async (req, res) => {
    const { event } = req.body;

    if (event && event.message) {
        const messageRaw = JSON.parse(event.message.content).text;
        const sender = event.sender.sender_id.user_id;

        await axios.post('https://hooks.zapier.com/hooks/catch/17366827/u47l9lj/', {
            message: messageRaw,
            sender: sender,
            timestamp: new Date().toISOString()
        });
    }

    res.send({ code: 0 });
});

// ✅ 使用 Render 提供的 PORT 环境变量
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Webhook server listening on port ${PORT}`);
});