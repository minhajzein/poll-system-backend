import Poll from "../models/Poll.mjs";
import { createAPoll, getAllPolls, getById, registerAPoll } from "../services/poll.service.mjs";

export const getPolls = async (req, res) => {
    try {
        const polls = await getAllPolls();
        res.json(polls);
    } catch (error) {
        console.log(error);
        res.status(500).send(error);
    }
}

export const createPoll = async (req, res) => {
    try {
        const pollData = req.body;
        const existingPoll = await Poll.findOne({ question: pollData.question });

        if (existingPoll) {
            return res.status(400).send("Poll already exists");
        }

        const newPoll = await createAPoll(pollData);
        res.status(201).json({ success: true });
    } catch (error) {
        console.log(error);
        res.status(500).send(error);
    }
}

export const getPollById = async (req, res) => {
    try {
        const pollId = req.params.id;

        const poll = await getById(pollId);
        if (!poll) return res.status(404).send("Poll not found");
        res.json(poll);
    } catch (error) {
        console.log(error);
        res.status(500).send(error);
    }
}


export const registerPoll = async (req, res) => {
    try {
        const pollData = req.body;
        const id = req.params.id;
        await registerAPoll(id, pollData);
        res.status(201).json({ success: true });
    } catch (error) {
        console.log(error);
        res.status(500).send(error);
    }
}