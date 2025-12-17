// import User from "../models/user.model.js";
import bcrypt from "bcrypt"
// import UserActivity from "../models/useractivity.model.js";
import { User } from "../utils/association.js";
import { UserActivity } from "../utils/association.js";
import { Op, fn, col, literal } from "sequelize";


const register_user = async (req,res) => {
    try {
        const {name , address , email , password } = req.body

        const existedUser = await User.findOne({where: {email}})
        if(existedUser){
            return res.json({status: false , message: "user already existed"})
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await User.create({
            name,
            address,
            email,
            password: hashedPassword
        })

        return res.json({
            status: true,
            message: "User Registered successfully",
            data: user
        })

    } catch (error) {
        return res.send({status: false , message: error.message})
    }
}

const delete_user = async (req, res) => {
  try {

    const {user_id} = req.query

    const user = await User.findByPk(user_id)
    if(!user){
      return res.json({status: false , message: "User not found"})
    }

    await user.destroy()

    return res.json({
      status: true,
      message: "user deleted successfully",
      deletedUser: user
    })
    
  } catch (error) {
    return res.josn({status: false , message: error.message})
  }
}

const update_userDetail  = async (req ,res) => {
  try {
    const {user_id} = req.params
    const { address } = req.body

    const user = await User.findByPk(user_id)
    if(!user){
      return res.json({status: false , message: "User not found"})
    }

    await User.update(
    {address: address || user.address},
    { where: { id: user_id } }
   )

    return res.json({
      status: true,
      message: "address updated",
    })


  } catch (error) {
    return res.json({status: false , message: error.message})
  }
}

const add_your_activity = async (req,res) => {

    const {calories , steps , user_id} = req.body

    const user = await User.findByPk(user_id)
    if(!user){
        return res.json({status: false , message: "user not found"})
    }

    const createUserActivity = await UserActivity.create({
        user_id,
        calories,
        steps
    })
    
    return res.json({
        status: true,
        message: "user activity saved successfully",
        data: createUserActivity
    })
}

const get_user_activity = async (req ,res) => {
  try {

    const {user_id} = req.query

    const user = await User.findByPk(user_id)
    if(!user){
      return res.json({status: false , message: "User not found"})
    }

    const activities = await UserActivity.findAll({
      where: {user_id},
      attributes: [
        // [fn("YEAR" , col("created_at")), "year"],
        [fn("WEEK" , col("created_at") , 1), "week"],
        [fn("SUM" , col("calories")) , "total_calories"],
        [fn("SUM" , col("steps")) , "total_steps"],
      ],
      group: [fn("WEEK" , col("created_at"), 1)],
      order: [
        // fn("YEAR" , col("created_at")),
        fn("WEEK", col("created_at") , 1)
      ],
      raw: true
    })
    
    if(!activities.length){
      return res.json({status: false , message: "no activities on these day"})
    }

    return res.json({
      status: true,
      message: "User fetched successfully",
      data: activities
    })

  } catch (error) {
    return res.json({status: false , message: error.message})
  }
}

const update_user_activity = async (req ,res) => {
  try {

    const {activity_id} = req.params
    const {calories , steps} = req.body

    const existingActivity = await UserActivity.findByPk(activity_id)
    if(!existingActivity){
      return res.json({status: false , message: "activity not found"})
    }

    existingActivity.calories = calories ?? existingActivity.calories
    existingActivity.steps = steps ?? existingActivity.steps
    await existingActivity.save()

    return res.json({
      status: true,
      message: "updatedd",
      data: existingActivity
    })
    
  } catch (error) {
    return res.json({status: false , message: error.message})
  }
}

export {
  register_user,
  add_your_activity,
  update_userDetail,
  get_user_activity,
  update_user_activity,
  delete_user
}