import userModele from "../models/user.modele.js";
import respsonse from "../utils/response.js";

const getData = async (req, res, next) => {
  try {
    const data = await userModele.aggregate([
      {
        $facet: {
          statistics: [
            {
              $group: {
                _id: null,
                totalUsers: { $sum: 1 },
                admins: {
                  $sum: { $cond: [{ $eq: ["$role", "admin"] }, 1, 0] },
                },
                managers: {
                  $sum: { $cond: [{ $eq: ["$role", "manager"] }, 1, 0] },
                },
                workers: {
                  $sum: { $cond: [{ $eq: ["$role", "worker"] }, 1, 0] },
                },
              },
              $project: {
                _id: 0,
                totalUsers: 1,
                admins: 1,
                managers: 1,
                workers: 1,
              },
            },
          ],
          latestUsers: [
            { $sort: { createdAt: -1 } },
            { $limit: 5 },
            { $project: { password: 0 } },
          ],
        },
      },
    ]);
    const totalData = {
      statistics: data[0].statistics[0],
      latestUsers: data[0].latestUsers,
    };
    respsonse(res, 200, "Success", totalData);
  } catch (error) {
    next(error);
  }
};
export default getData;
