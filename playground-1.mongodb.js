
use('menudb_test');
// Perform the aggregation
db.ingredients.aggregate([
  {
    $lookup: {
      from: "recipes",
      localField: "_id",
      foreignField: "ingredients._id",
      as: "recipes"
    }
  },
  {
    $project: {
      _id: 1,
      name: 1,
      recipes: {
        _id: 1,
        name: 1
      }
    }
  }
])

use('menudb_test');

// Executa l'agregació
db.recipes.aggregate([
  {
    $unwind: "$ingredients"
  },
  {
    $lookup: {
      from: "ingredients",
      localField: "ingredients._id",
      foreignField: "_id",
      as: "ingredientDetails"
    }
  },
  {
    $match: {
      "ingredientDetails": { $eq: [] }
    }
  },
  {
    $project: {
      _id: 1,
      name: 1,
      "ingredients.name": 1,
      "ingredients._id": 1
    }
  }
])