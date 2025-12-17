import User from "../models/user.model.js";
import UserActivity from "../models/useractivity.model.js";

User.hasMany(UserActivity, {
  foreignKey: "user_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE"
});

UserActivity.belongsTo(User, {
  foreignKey: "user_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE"
});

export {
    User,
    UserActivity
}