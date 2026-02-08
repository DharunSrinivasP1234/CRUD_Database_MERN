const User = require("../Model/userModel.js");

const create = async (req, res) => {
    try {
        const newUser = new User(req.body);
        const { email, employeeId } = newUser;

        const userExists = await User.findOne({ email,employeeId });
        if (userExists) {
            return res.status(400).json({ message: "User already exists" });
        }

        const saveData = await newUser.save();
        res.status(201).json({message:"User Created Sucessfully"});
        
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
};

const getAllUsers = async (req, res) => {
    try {
        const useraData = await User.find();
        if (!useraData || useraData.length == 0) {
            return res.status(404).json({ message: 'User Data Not Found!' })
        }
        res.status(200).json(useraData);
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
};

const getUserById = async (req, res) => {
    try {
        const id = req.params.id;
        const userExist = await User.findById(id);
        if (!userExist) {
            return res.status(404).json({ message: 'User Not Found!' })
        }
        res.status(200).json(userExist);
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
};
const update = async (req, res) => {
    try {
        const id = req.params.id;
        const userExist = await User.findById(id);
        if (!userExist) {
            return res.status(404).json({ message: 'User Not Found!' })
        }
        const updateData = await User.findByIdAndUpdate(id, req.body, {
            new: true
        });
        res.status(200).json(updateData);
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
};
const deleteUser = async(req,res) =>{
   try {
    const id = req.params.id;
        const userExist = await User.findById(id);
        if (!userExist) {
            return res.status(404).json({ message: 'User Not Found!' })
        }
        await User.findByIdAndDelete(id);
        res.status(200).json({message:"User Deleted Sucessfully"})
   } catch (error) {
     res.status(500).json({ errorMessage: error.message });
   }
};
module.exports = { create, getAllUsers, getUserById, update ,deleteUser};
// module.exports = { getAllUsers };
