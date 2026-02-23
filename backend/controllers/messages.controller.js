import Conversation from "../models/conversations.model.js"
import Message from "../models/message.model.js"
import { getReceiverSocketId, io } from "../socket/socket.js";

export const sendMessage = async (req, res) => {
    try {
        const { message } = req.body;
        const { id: receiverId } = req.params;
        const senderId = req.User._id;

        // console.log(senderid, " sender ")
        // console.log(receiverid, "receiver id ")

        let conversation = await Conversation.findOne({
            participants: { $all: [senderId, receiverId] }
        })
        if (!conversation) {
            conversation = await Conversation.create({
                participants: [senderId, receiverId]
            })
        }

        const newMessage = new Message({
            senderId,
            receiverId,
            message
        })

        // console.log(newMessage, " new msg ")
        if (newMessage) {
            conversation.messages.push(newMessage._id);
        }

        await Promise.all([conversation.save(), newMessage.save()]);

const receiverSocketid = getReceiverSocketId(receiverId);
if(receiverSocketid) {
    io.to(receiverSocketid).emit("newMessage", newMessage)
}

        res.status(201).json(newMessage);

    } catch (error) {
        console.log("Error at sendMessage controller ", error.message)
        res.status(500).json({ error: "internal server error ... " })
    }

}


export const getMessages = async (req, res) => {
    try {

        const { id: userToChatid } = req.params;
        const senderId = req.User._id;

        const conversation = await Conversation.findOne({
            participants: { $all: [senderId, userToChatid] },
        }).populate("messages");

        // console.log( await conversation.populate("messages") , "conver ")

        if (!conversation) return res.status(200).json([])

        const messages = conversation.messages;


        res.status(200).json(messages);

    } catch (error) {

        console.log("Error at getMessages controller ", error.message)
        res.status(500).json({ error: "internal server error ... " })
    }

}