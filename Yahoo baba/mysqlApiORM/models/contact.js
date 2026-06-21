import { DataTypes } from "sequelize";

import sequelize from "./index.js";

const Contact = sequelize.define("contactss", {
  first_name: { type: DataTypes.STRING, allowNull: false },
  last_name: { type: DataTypes.STRING },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  phone: { type: DataTypes.STRING },
  address: { type: DataTypes.STRING },
});

export default Contact;
