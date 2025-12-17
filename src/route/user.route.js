import express from "express";
import Joi from "joi"
import { validate } from "../utils/validate.js"
import { add_your_activity, delete_user, get_user_activity, register_user, update_user_activity, update_userDetail } from "../controller/user.controller.js";

const router = express.Router();

/**
 * @swagger
 * /api/user/registeruser:
 *   post:
 *     summary: Register new user
 *     description: Creates a new user account
 *     tags: [User]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               address:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: User registered successfully
 *       400:
 *         description: Validation error
 */

router.post(
  "/registeruser",
  validate(
    Joi.object({
      name: Joi.string().required(),
      address: Joi.string().optional(),
      email: Joi.string().email().required(),
      password: Joi.string().min(6).required(),
    })
  ),
  register_user
);

/**
 * @swagger
 * /api/user/delete_user:
 *   delete:
 *     summary: Delete a user
 *     description: Permanently deletes a user by providing user_id as a query parameter
 *     tags: [User]
 *     parameters:
 *       - in: query
 *         name: user_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the user to delete
 *     responses:
 *       200:
 *         description: User deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "user deleted successfully"
 *                 deletedUser:
 *                   type: object
 *                   description: Details of the deleted user
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal server error
 */
router.delete("/delete_user", delete_user);


/**
 * @swagger
 * /api/user/update-address/{user_id}:
 *   patch:
 *     summary: Update user's address
 *     description: Update the address of a specific user by their user_id
 *     tags: [User]
 *     parameters:
 *       - in: path
 *         name: user_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the user whose address needs to be updated
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               address:
 *                 type: string
 *                 example: "123, Main Street, New York"
 *     responses:
 *       200:
 *         description: Address updated successfully
 *       404:
 *         description: User not found
 *       400:
 *         description: Invalid request body
 *       500:
 *         description: Internal server error
 */
router.patch("/update-address/:user_id" , update_userDetail)

/**
 * @swagger
 * /api/user/addyouractivity:
 *   post:
 *     summary: Add activity of user
 *     description: Stores calories burned and steps walked of a user
 *     tags: [User Activity]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               user_id:
 *                 type: integer
 *               calories:
 *                 type: integer
 *               steps:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Activity added successfully
 *       400:
 *         description: Validation error
 */
router.post(
  "/addyouractivity",
  validate(
    Joi.object({
      user_id: Joi.number().required(),
      calories: Joi.number().required(),
      steps: Joi.number().required(),
    })
  ),
  add_your_activity
);

/**
 * @swagger
 * /api/user/get_user_activity:
 *   get:
 *     summary: Get activity of a user
 *     description: Returns weekly calories and steps data for a specific user
 *     tags: [User Activity]
 *     parameters:
 *       - in: query
 *         name: user_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the user whose activity needs to be fetched
 *     responses:
 *       200:
 *         description: User activities fetched successfully
 *       404:
 *         description: User not found
 *       400:
 *         description: No activity found for the user
 */
router.get("/get_user_activity", get_user_activity);


/**
 * @swagger
 * /api/user/update_user_activity/{activity_id}:
 *   put:
 *     summary: Update user activity data
 *     description: Update calories or steps for a specific user activity record using activity_id
 *     tags: [User Activity]
 *     parameters:
 *       - in: path
 *         name: activity_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the activity record to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               calories:
 *                 type: integer
 *               steps:
 *                 type: integer
 *     responses:
 *       200:
 *         description: User activity updated successfully
 *       404:
 *         description: Activity record not found
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal server error
 */
router.put("/update_user_activity/:activity_id", update_user_activity);

export default router;