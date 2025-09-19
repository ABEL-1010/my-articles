import { generateToken }  from "../lib/utils.js";
import User from "../modals/User.js"
import bcrypt from "bcryptjs";

//sign up
export const signup = async (req, res) => {
    const { fullName, email, password } = req.body;
  
    try {
      if (!fullName || !password || !email) {
        return res.status(400).json({ success: false, message: "Missing details" });
      }
  
      const user = await User.findOne({ email });
      if (user) {
        return res.status(400).json({ success: false, message: "Account already exists" });
      }
  
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
  
      const newUser = await User.create({
        fullName,
        email,
        password: hashedPassword,
      });
  
      const token = generateToken(newUser._id);
  
      // Exclude password from response
      const userWithoutPassword = newUser.toObject();
      delete userWithoutPassword.password;
  
      res.status(201).json({
        success: true,
        userData: userWithoutPassword,
        token,
        message: "Account created successfully",
      });
    } catch (error) {
      console.error(error.message);
      res.status(500).json({ success: false, message: error.message });
    }
  };
//controller to login user
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Check if user exists first
        const userData = await User.findOne({ email });
        if (!userData) {
            return res.json({ success: false, message: "Invalid credentials" });
        }

        // Then check password
        const isPasswordCorrect = await bcrypt.compare(password, userData.password);
        
        if (!isPasswordCorrect) {
            return res.json({ success: false, message: "Invalid credentials" });
        }

        const token = generateToken(userData._id); // ← FIXED: userData, not newData
    
        res.json({ success: true, userData, token, message: "Login successful" });
   
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
};

//controller to check if user is authenticated
export const checkAuth = (req, res)=>{
    res.json({success: true, user: req.user});  
}

//controller to update user
export const updateUser = async (req, res) => {
    try {
        const { fullName, email, password } = req.body;
        const userId = req.user._id; // Get user ID from the authenticated user

        // Find the user by ID
        const user = await User.findById(userId);
        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }

        // Prepare update object
        const updateData = {};
        
        if (fullName) updateData.fullName = fullName;
        
        if (email) {
            // Check if email is already taken by another user
            const existingUser = await User.findOne({ 
                email, 
                _id: { $ne: userId } // Exclude current user from the check
            });
            if (existingUser) {
                return res.json({ success: false, message: "Email already in use" });
            }
            updateData.email = email;
        }

        if (password) {
            const salt = await bcrypt.genSalt(10);
            updateData.password = await bcrypt.hash(password, salt);
        }

        // Update the user
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            updateData,
            { new: true, runValidators: true } // Return updated document and run validators
        ).select("-password"); // Exclude password from the response

        res.json({ 
            success: true, 
            userData: updatedUser, 
            message: "User updated successfully" 
        });

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
}
