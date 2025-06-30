const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const cors = require('cors');
const bodyParser = require('body-parser');
const { cloudinary } = require('./utils/Cloudinary');
const authRoutes = require('./routes/authRoutes');
const postRoutes = require('./routes/postRoutes');  

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('uploads')); 

app.get('/', (req, res) => {
    res.send("Hello world");
});

app.use('/api/auth', authRoutes);
app.use("/api/posts", postRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
