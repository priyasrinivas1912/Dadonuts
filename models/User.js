const { Model, DataTypes, Sequelize } = require("sequelize");
const path = require("path");

const sequelize = new Sequelize("dadonuts-db", "user", "pass", {
    dialect: "sqlite",
    storage: path.join(__dirname, "../db/users.sqlite")
});

sequelize.sync({force: false})
    .then(() => console.log("✓ Database is ready"))
    .catch((err) => console.error("✗ Database error:", err));

class User extends Model {}

User.init({
    firstname: {
        type: DataTypes.STRING
    },
    surname: {
        type: DataTypes.STRING
    },
    email: {
        type: DataTypes.STRING
    },
    password: {
        type: DataTypes.STRING
    },
    uid: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4
    },
    street1: {
        type: DataTypes.STRING
    },
    street2: {
        type: DataTypes.STRING
    },
    city: {
        type: DataTypes.STRING
    },
    postcode: {
        type: DataTypes.STRING
    },
    phone: {
        type: DataTypes.STRING
    },
}, {
    sequelize,
    modelName: "user",
    timestamps: true
});

module.exports = { User, sequelize };
