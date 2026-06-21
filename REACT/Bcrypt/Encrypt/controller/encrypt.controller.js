import brcypt from "bcrypt";

const encryptData = async (req, res) => {
  try {
    const data = req.body?.data;

    if (!data) {
      return res
        .status(400)
        .json({ message: "Invalid Request Payload is Missing" });
    }
    const encrypted = await brcypt.hash(data.toString(), 12);
    res.status(200).json({ data: encrypted });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export default encryptData;
