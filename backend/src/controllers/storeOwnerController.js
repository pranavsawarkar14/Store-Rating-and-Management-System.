import { User, Store, Rating } from '../models/index.js';
import sequelize from '../config/database.js';

export const getDashboard = async (req, res, next) => {
  try {
    const ownerId = req.user.id;

    // Find store owned by this user
    const store = await Store.findOne({
      where: { owner_id: ownerId },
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
      ],
      raw: true,
    });

    if (!store) {
      return res.status(404).json({ message: 'No store linked to this owner' });
    }

    // Get all ratings for this store with user details
    const ratings = await Rating.findAll({
      where: { store_id: store.id },
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'name', 'email'],
        },
      ],
      order: [['created_at', 'DESC']],
    });

    // Format raters data
    const raters = ratings.map((r) => ({
      name: r.user.name,
      email: r.user.email,
      rating: r.rating,
    }));

    res.json({
      store: {
        id: store.id,
        name: store.name,
        address: store.address,
        averageRating: store.averageRating,
      },
      raters,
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
