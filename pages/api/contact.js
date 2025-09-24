import { MongoClient } from "mongodb";

export default async function handler(req, res) {
  if (req.method === "POST") {
    const { email, name, message } = req.body;

    if (
      !email ||
      !email.includes("@") ||
      !name ||
      name.trim() === "" ||
      !message ||
      message.trim() === ""
    ) {
      res.status(422).json({ message: "Invalid Input" });
      return;
    }

    const newMessage = {
      id: new Date().toISOString(),
      email,
      name,
      message,
    };

    let client;

    try {
      client = await MongoClient.connect(
        process.env.MONGODB_API
      );
    } catch (error) {
      res.status(500).json({ message: "connection Failed." });
      return;
    }

    let result;
    try {
      const db = client.db("blogs");
      result = await db.collection("messages").insertOne(newMessage);
      newMessage.id = result.insertedId;
    } catch (error) {
      res.status(500).json({ message: "Message not stored." });
    }
    client.close();
    console.log(newMessage);

    console.log(result);

    res.status(201).json(newMessage);
  }
}
