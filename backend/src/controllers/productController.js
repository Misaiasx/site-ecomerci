const Product = require('../models/Product');
const { Op } = require('sequelize');

exports.list = async (req, res) => {
  const { q, minPrice, maxPrice, limit = 50, offset = 0 } = req.query;
  const where = {};
  if (q) where[Op.or] = [
    { name: { [Op.iLike]: `%${q}%` } },
    { description: { [Op.iLike]: `%${q}%` } }
  ];
  if (minPrice) where.price = { ...(where.price||{}), [Op.gte]: minPrice };
  if (maxPrice) where.price = { ...(where.price||{}), [Op.lte]: maxPrice };

  const products = await Product.findAll({ where, limit: parseInt(limit), offset: parseInt(offset) });
  res.json(products);
};

exports.get = async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  if (!product) return res.status(404).json({ error: 'Produto não encontrado' });
  res.json(product);
};

exports.create = async (req, res) => {
  const { name, slug, description, price, stock, images } = req.body;
  try {
    const product = await Product.create({ name, slug, description, price, stock, images });
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  if (!product) return res.status(404).json({ error: 'Produto não encontrado' });
  try {
    await product.update(req.body);
    res.json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  if (!product) return res.status(404).json({ error: 'Produto não encontrado' });
  await product.destroy();
  res.json({ message: 'Removido' });
};
