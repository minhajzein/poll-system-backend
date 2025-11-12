
import { createPoll, getPollById, getPolls, registerPoll } from "../repositories/polls.repo.mjs";


export const createAPoll = async (pollData) => {
    try {
        const poll = await createPoll(pollData);
        return poll;
    } catch (error) {
        console.log(error);
        return error;
    }
}

export const getAllPolls = async () => {
    try {
        const polls = await getPolls()
        return polls;
    } catch (error) {
        console.log(error);
        return error;
    }
}


export const getById = async (pollId) => {
    try {
        const poll = await getPollById(pollId);
        return poll;
    } catch (error) {
        console.log(error);
        return error;
    }
}


export const registerAPoll = async (id, choosed) => {
    try {
        const poll = await getPollById(id);
        if (!poll) {
            throw new Error("Poll not found");
        }
        const votes = [];

        if (poll.votes.length > 0) {
            poll.votes.forEach(vote => {
                if (vote.option === choosed.option) {
                    votes.push({ option: vote.option, count: vote.count + 1 });
                } else {
                    votes.push({ option: vote.option, count: vote.count });
                }
            })
        } else {
            poll.options.forEach(option => {
                if (option === choosed.option) {
                    votes.push({ option: option, count: 1 });
                } else {
                    votes.push({ option, count: 0 });
                }
                return { option, count: 0 };
            });
        }

        const newPoll = await registerPoll(id, votes);
        return newPoll;
    } catch (error) {
        console.log(error);
        return error;
    }
}   