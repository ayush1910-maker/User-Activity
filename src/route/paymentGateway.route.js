import express from "express";
import Joi from "joi"
import { validate } from "../utils/validate.js"
import {processPayment } from "../controller/paymentGateway.controller.js";


const router = express.Router();


/**
 * @swagger
 * /api/payment/process-payment:
 *   post:
 *     summary: Create a new payment session
 *     description: Generates a new payment session and stores payment details
 *     tags: [Payment]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               user_id:
 *                 type: integer
 *               amount:
 *                 type: number
 *               currency:
 *                 type: string
 *                 example: USD
 *               payment_method:
 *                 type: string
 *               description:
 *                 type: string
 *             required:
 *               - user_id
 *               - amount
 *               - payment_method
 *     responses:
 *       200:
 *         description: Payment session created successfully
 *       400:
 *         description: Validation or processing error
 */

router.post("/process-payment" , processPayment)


export default router