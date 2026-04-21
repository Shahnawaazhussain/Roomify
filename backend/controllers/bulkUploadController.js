const User = require('../models/User');
const { successResponse, errorResponse } = require('../utils/apiResponse');
const { validateWorkEmail, WORK_EMAIL_DOMAIN } = require('../utils/validation');

const bulkUploadUsers = async (req, res, next) => {
  try {
    const { users } = req.body;

    if (!users || !Array.isArray(users)) {
      return errorResponse(res, 'Invalid data format. Expected array of users.', 400);
    }

    const results = {
      added: 0,
      updated: 0,
      failed: 0,
      errors: []
    };

    for (const userData of users) {
      try {
        const { name, email, password, role } = userData;

        if (!name || !email || !password) {
          results.failed++;
          results.errors.push(`Missing required fields for: ${email || 'unknown'}`);
          continue;
        }

        const workEmailError = validateWorkEmail(email);
        if (workEmailError) {
          results.failed++;
          results.errors.push(`Invalid email ${email}: Only ${WORK_EMAIL_DOMAIN} addresses are allowed`);
          continue;
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
          existingUser.name = name;
          if (role && ['admin', 'approver', 'requester'].includes(role)) {
            existingUser.role = role;
          }
          await existingUser.save();
          results.updated++;
        } else {
          await User.create({
            name,
            email,
            password,
            role: role || 'requester'
          });
          results.added++;
        }
      } catch (err) {
        results.failed++;
        results.errors.push(`Error processing: ${userData.email || 'unknown'} - ${err.message}`);
      }
    }

    return successResponse(res, { results }, `Bulk upload completed. Added: ${results.added}, Updated: ${results.updated}, Failed: ${results.failed}`);
  } catch (error) {
    next(error);
  }
};

module.exports = { bulkUploadUsers };
