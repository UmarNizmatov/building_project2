import projectModel from "../models/project.model.js";

const getAllCategorisExspenses = async (req, res, next) => {
  try {
    let projectExpenses = await projectModel.aggregate([
      {
        $lookup: {
          from: "expenses",
          localField: "_id",
          foreignField: "project",
          as: "expenses",
        },
      },
      { $unwind: "$expenses" },
      {
        $group: {
          _id: "$expenses.title",
          totalExpenses: { $sum: "$expenses.amount" },
        },
      },
      {
        $project: {
          _id: 0,
          title: "$_id",
          totalExpenses: 1,
        },
      },
      {
        $sort: {
          totalExpenses: -1,
        },
      },
    ]);

    return res.status(200).json(projectExpenses);
  } catch (error) {
    next(error);
  }
};
const getExpensesGroupByProject = async (req, res, next) => {
  try {
    let projectExpenses = await projectModel.aggregate([
      {
        $lookup: {
          from: "expenses",
          localField: "_id",
          foreignField: "project",
          as: "expenses",
        },
      },
      {
        $unwind: "$expenses",
      },
      {
        $group: {
          _id: "$_id",
          name: { $first: "$name" },
          totalExpenses: { $sum: "$expenses.amount" },
        },
      },

      {
        $project: {
          _id: 0,
          project: "$_id",
          totalExpenses: 1,
          name: 1,
        },
      },
      {
        $sort: {
          totalExpenses: -1,
        },
      },
    ]);
    return res.status(200).json(projectExpenses);
  } catch (error) {
    next(error);
  }
};

export { getAllCategorisExspenses, getExpensesGroupByProject };
