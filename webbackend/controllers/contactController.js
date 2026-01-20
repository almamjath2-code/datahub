const Contact = require('../models/Contact');

exports.getContacts = async (req, res) => {
  try {
    if (req.user.role !== 'analyst') {
      return res.status(403).json({ message: 'Access denied' });
    }
    const contacts = await Contact.findAll();
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};