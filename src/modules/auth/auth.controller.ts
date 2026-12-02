import { RequestHandler } from "express";
import user_services from "./auth.service";

const createUser: RequestHandler = async (req, res) => {
  console.log("user controller", req.body);

  try {
    const result = await user_services.insertUserIntoDb(req.body);

    console.log("user controller", result);

    res.status(201).send({
      success: true,
      message: "User registered successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(error.code === "23505" ? 409 : 400).send({
      success: false,
      message: `User is failed to register. Error: ${error.message}`,
      data: null,
      error: error.message,
    });
  }
};

const loginUser: RequestHandler = async (req, res) => {
  try {
    const result = await user_services.loginUser(req.body);
    res.status(result.statusCode).send({
      success: result.success,
      message: result.message,
      data: { ...result.data },
    });
  } catch (error: any) {
    res.status(401).send({
      success: false,
      message: error.message,
      data: null,
      error: error,
    });
  }
};

const getAllUsers: RequestHandler = async (req, res) => {
  try {
    const result = await user_services.getUsers();
    res.status(200).send({
      success: true,
      message: "Users are retrieved successfully!",
      data: result,
      error: null,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "No user found",
      data: null,
      error: error,
    });
  }
};

const user_controllers = { getAllUsers, createUser, loginUser };

export default user_controllers;
