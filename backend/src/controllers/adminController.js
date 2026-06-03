import { User, Store, Rating } from '../models/index.js';
import { Op } from 'sequelize';
import sequelize from '../config/database.js';

export const getDashboard = async (req, res, next) => {
  try {
    const [totalUsers, totalStores, totalRatings] = await Promise.all([
      User.count(),
      Store.count(),
      Rating.count(),
    ]);

    res.json({
      totalUsers,
      totalStores,
      totalRatings,
    });
  } catch (error) {
    next(error);
  }
};

export const createUser = async (req, res, next) => {
  try {
    const { name, email, password, address, role } = req.body;

    // Check if email already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      address,
      role: role || 'user',
    });

    res.status(201).json({
      message: 'User created successfully',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        address: user.address,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getAllUsers = async (req, res, next) => {
  try {
    const { name, email, address, role, sortBy = 'name', order = 'ASC' } = req.query;

    // Build filter conditions
    const where = {};
    if (name) {
      where.name = { [Op.like]: `%${name}%` };
    }
    if (email) {
      where.email = { [Op.like]: `%${email}%` };
    }
    if (address) {
      where.address = { [Op.like]: `%${address}%` };
    }
    if (role) {
      where.role = role;
    }

    // Validate sortBy field
    const validSortFields = ['name', 'email', 'address', 'role'];
    const orderField = validSortFields.includes(sortBy) ? sortBy : 'name';
    const orderDirection = order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    const users = await User.findAll({
      where,
      attributes: { exclude: ['password'] },
      order: [[orderField, orderDirection]],
    });

    res.json({ users });
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id, {
      attributes: { exclude: ['password'] },
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const userData = {
      id: user.id,
      name: user.name,
      email: user.email,
      address: user.address,
      role: user.role,
      created_at: user.created_at,
      updated_at: user.updated_at,
    };

    // If store owner, include their store's average rating
    if (user.role === 'store_owner') {
      const store = await Store.findOne({
        where: { owner_id: id },
        attributes: [
          'id',
          'name',
          [
            sequelize.literal(
              '(SELECT ROUND(AVG(r.rating), 2) FROM ratings r WHERE r.store_id = Store.id)'
            ),
            'averageRating',
          ],
        ],
        raw: true,
      });

      userData.store = store;
    }

    res.json({ user: userData });
  } catch (error) {
    next(error);
  }
};

export const getAllStores = async (req, res, next) => {
  try {
    const { sortBy = 'name', order = 'ASC' } = req.query;

    // Validate sortBy field
    const validSortFields = ['name', 'email', 'address', 'rating'];
    let orderClause;

    if (sortBy === 'rating') {
      orderClause = [[sequelize.literal('averageRating'), order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC']];
    } else {
      const orderField = validSortFields.includes(sortBy) ? sortBy : 'name';
      const orderDirection = order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';
      orderClause = [[orderField, orderDirection]];
    }

    const stores = await Store.findAll({
      attributes: [
        'id',
        'name',
        'email',
        'address',
        [
          sequelize.literal(
            '(SELECT ROUND(AVG(r.rating), 2) FROM ratings r WHERE r.store_id = Store.id)'
          ),
          'averageRating',
        ],
      ],
      order: orderClause,
      raw: true,
    });

    res.json({ stores });
  } catch (error) {
    next(error);
  }
};

export const createStore = async (req, res, next) => {
  try {
    const { name, email, address, owner_id } = req.body;

    // Check if email already exists
    const existingStore = await Store.findOne({ where: { email } });
    if (existingStore) {
      return res.status(409).json({ message: 'Store email already registered' });
    }

    // If owner_id provided, verify it's a store_owner
    if (owner_id) {
      const owner = await User.findByPk(owner_id);
      if (!owner || owner.role !== 'store_owner') {
        return res.status(400).json({ message: 'Invalid owner_id. Must be a store_owner.' });
      }
    }

    // Create store
    const store = await Store.create({
      name,
      email,
      address,
      owner_id: owner_id || null,
    });

    res.status(201).json({
      message: 'Store created successfully',
      store: {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        owner_id: store.owner_id,
      },
    });
  } catch (error) {
    next(error);
  }
};
