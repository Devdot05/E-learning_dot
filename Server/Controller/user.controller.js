const userModel = require("../Model/user.model");
const jwt = require("jsonwebtoken");
require("dotenv").config()
const ACCESS_KEY = process.env.ACCESS_SECRET_TOKEN;
const REFRESH_KEY = process.env.REFRESH_SECRET_TOKEN;
const NODE_ENV = process.env.NODE_ENV

function generateToken(user) {
    const accessToken = jwt.sign({id: user._id, role: user.role}, ACCESS_KEY, {expiresIn: '15min'});
    const refreshToken = jwt.sign({id: user._id}, REFRESH_KEY, {expiresIn: "7d"})

    return {accessToken, refreshToken}
};

const register = async(req,res) => {
    // console.log('BODY:', req.body);
    try{
        const {name, email, password, role} = req.body;
        if(!email || !password || !role) {
            return res.status(400).json({error: 'email, password and role are require'})
        }

        if(role === "student" & !name){
            return res.status(400).json({error: "name is require"});
        }

        const user = new userModel({name, email, password, role});
        await user.save()

        const {accessToken, refreshToken} = generateToken(user);
        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        res.status(200).json({accessToken, role: user.role})
    }catch (err) {
        console.error("Register error:", err);
        res.status(500).json({ error: "Server error", details: err.message });
    }
}

const login = async (req, res) => {
    console.log(req);
    
    try{
        const {email, password} = req.body;
        const user = await userModel.findOne({email});
        console.log(user);
        
        if(!user) return res.status(400).json({error: "invalid email or password"});
        
        if(user){
            user.validatePassword(req.body.password, (err, same) => {
                if(err){
                    console.log(err)
                }
                if(same){
                    const {accessToken, refreshToken} = generateToken(user);
                    res.cookie("refreshToken", refreshToken, {
                        httpOnly: false,
                        secure: NODE_ENV === "production",
                        sameSite: "strict",
                        path: "/",
                        maxAge: 7 * 24 * 60 * 60 * 1000,
                    });

                    res.status(200).json({accessToken, role: user.role})
                }
            })
        }
    }catch(err){

    }
}

const refresh = (req, res) => {
    const token = req.cookie.refreshToken;
    if(!token) {
        return res.status(401).json({error: "No refresh token"})
    }

    jwt.verify(token, REFRESH_KEY, (err, decoded) => {
        if(err) return res.status(403).json({error: "Invalid refresh token"});

        const newAccessToken = jwt.sign({id: decoded.id, role: decoded.role}, ACCESS_KEY, {expiresIn: "15min"});

        res.json({accessToken: newAccessToken})

    })
}

const logout = (req, res) => {
    res.clearCookie("refreshToken", { path: "/" });
  res.json({ message: "Logged out successfully" });
}


module.exports= {register, login, refresh, logout}