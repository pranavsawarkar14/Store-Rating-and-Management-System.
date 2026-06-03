import { User, Store, Rating } from '../models/index.js';
import { Op } from 'sequelize';
import sequelize from '../config/database.js';

export const getStoresWithRatings = async (req, res, next) => {
  try {
    const { search } = req.query;
    const userId = req.user.id;

    // Build filter conditions
    const where = {};
    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { address: { [Op.like]: `%${search}%` } },
      ];
    }

    const stores = await Store.findAll({
      where,
      attributes: [
        'id',
        'name',
        'address',
        [
          sequelize.literal(
            '(SELECT ROUND(AVG(r.rating), 2) FROM ratings r WHERE r.store_id = Store.id)'
          ),
          'averageRating',
        ],
        [
          sequelize.literal(
            `(SELECT r.rating FROM ratings r WHERE r.store_id = Store.id AND r.user_id = ${userId})`
          ),
          'myRating',
        ],
      ],
      order: [['name', 'ASC']],
      raw: true,
    });

    res.json({ stores });
  } catch (error) {
    next(error);
  }
};

export const submitRating = async (req, res, next) => {
  try {
    const { store_id, rating } = req.body;
    const user_id = req.user.id;

    // Check if store exists
    const store = await Store.findByPk(store_id);
    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }

    // Check if rating already exists
    const existingRating = await Rating.findOne({
      where: { user_id, store_id },
    });

    if (existingRating) {
      return res.status(409).json({
        message: 'You have already rated this store. Use PUT to update.',
      });
    }

    // Create rating
    const newRating = await Rating.create({
      user_id,
      store_id,
      rating,
    });

    res.status(201).json({
      message: 'Rating submitted successfully',
      rating: {
        id: newRating.id,
        user_id: newRating.user_id,
        store_id: newRating.store_id,
        rating: newRating.rating,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const updateRating = async (req, res, next) => {
  try {
    const { storeId } = req.params;
    const { rating } = req.body;
    const user_id = req.user.id;

    // Find existing rating
    const existingRating = await Rating.findOne({
      where: { user_id, store_id: storeId },
    });

    if (!existingRating) {
      return res.status(404).json({ message: 'Rating not found' });
    }

    // Update rating
    existingRating.rating = rating;
    await existingRating.save();

    res.json({
      message: 'Rating updated successfully',
      rating: {
        id: existingRating.id,
        user_id: existingRating.user_id,
        store_id: existingRating.store_id,
        rating: existingRating.rating,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.user.id;

    // Find user
    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Verify current password
    const isPasswordValid = await user.comparePassword(currentPassword);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Current password is incorrect' });
    }

    // Update password
    user.password = newPassword;
    await user.save();

    res.json({ message: 'Password changed successfully' });
  } catch (error) {
    next(error);
  }
};
