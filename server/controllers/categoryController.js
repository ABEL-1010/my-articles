import Category from "../modals/Category.js";
import Article from "../modals/Articles.js";

// Create a new category
export const createCategory = async (req, res) => {
    try {
        const { name, description, coverImage } = req.body;
        
        // Check if category already exists
        const existingCategory = await Category.findOne({ 
            $or: [{ name }, { slug: name.toLowerCase().replace(/\s+/g, '-') }] 
        });
        
        if (existingCategory) {
            return res.json({ success: false, message: "Category already exists" });
        }

        const category = await Category.create({
            name,
            description,
            coverImage,
            createdBy: req.user._id
        });

        res.json({ 
            success: true, 
            category, 
            message: "Category created successfully" 
        });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Get all categories
export const getCategories = async (req, res) => {
    try {
        const categories = await Category.find({ isActive: true })
            .populate('createdBy', 'fullName profilePicture')
            .sort({ name: 1 });
        
        res.json({ success: true, categories });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Get single category
export const getCategory = async (req, res) => {
    try {
        const category = await Category.findOne({ 
            $or: [
                { _id: req.params.id },
                { slug: req.params.id }
            ],
            isActive: true 
        }).populate('createdBy', 'fullName profilePicture');
        
        if (!category) {
            return res.json({ success: false, message: "Category not found" });
        }
        
        res.json({ success: true, category });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Update a category
export const updateCategory = async (req, res) => {
    try {
        const { name, description, coverImage, isActive } = req.body;
        
        const category = await Category.findByIdAndUpdate(
            req.params.id,
            { name, description, coverImage, isActive },
            { new: true, runValidators: true }
        ).populate('createdBy', 'fullName profilePicture');
        
        if (!category) {
            return res.json({ success: false, message: "Category not found" });
        }
        
        res.json({ success: true, category, message: "Category updated successfully" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Delete a category
export const deleteCategory = async (req, res) => {
    try {
        // Check if category has articles
        const articlesCount = await Article.countDocuments({ category: req.params.id });
        
        if (articlesCount > 0) {
            return res.json({ 
                success: false, 
                message: `Cannot delete category with ${articlesCount} articles. Update articles first.` 
            });
        }

        const category = await Category.findByIdAndDelete(req.params.id);
        
        if (!category) {
            return res.json({ success: false, message: "Category not found" });
        }
        
        res.json({ success: true, message: "Category deleted successfully" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Get categories with article count
export const getCategoriesWithCount = async (req, res) => {
    try {
        const categories = await Category.aggregate([
            { $match: { isActive: true } },
            {
                $lookup: {
                    from: "articles",
                    localField: "name",
                    foreignField: "category",
                    as: "articles"
                }
            },
            {
                $project: {
                    name: 1,
                    slug: 1,
                    description: 1,
                    coverImage: 1,
                    articleCount: { $size: "$articles" },
                    createdAt: 1
                }
            },
            { $sort: { name: 1 } }
        ]);
        
        res.json({ success: true, categories });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Get popular categories (most articles)
export const getPopularCategories = async (req, res) => {
    try {
        const popularCategories = await Category.aggregate([
            { $match: { isActive: true } },
            {
                $lookup: {
                    from: "articles",
                    localField: "name",
                    foreignField: "category",
                    as: "articles"
                }
            },
            {
                $project: {
                    name: 1,
                    slug: 1,
                    coverImage: 1,
                    articleCount: { $size: "$articles" }
                }
            },
            { $sort: { articleCount: -1 } },
            { $limit: 10 }
        ]);
        
        res.json({ success: true, categories: popularCategories });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Toggle category status (active/inactive)
export const toggleCategoryStatus = async (req, res) => {
    try {
        const category = await Category.findById(req.params.id);
        
        if (!category) {
            return res.json({ success: false, message: "Category not found" });
        }
        
        category.isActive = !category.isActive;
        await category.save();
        
        res.json({ 
            success: true, 
            category, 
            message: `Category ${category.isActive ? 'activated' : 'deactivated'} successfully` 
        });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}