import Poll from "../models/Poll.mjs";

export const createPoll = async (pollData) => {
    try {
        const poll = await Poll.create(pollData);
        return poll;
    } catch (error) {
        console.log(error);
        return error;
    }
}

export const getPolls = async () => {
    try {
        const polls = await Poll.find();
        return polls;
    } catch (error) {
        console.log(error);
        return error;
    }
}

export const getPollById = async (pollId) => {
    try {
        const poll = await Poll.findById(pollId);
        return poll;
    } catch (error) {
        return error;
    }
}


export const registerPoll = async (id, votes) => {
    try {
        const poll = await Poll.findById(id);
        if (!poll) {
            throw new Error("Poll not found");
        }
        const newPoll = await Poll.findByIdAndUpdate(id, {
            votes: votes
        }, { new: true });
        return newPoll;
    } catch (error) {
        console.log(error);
        return error;
    }
}



export const deletePoll = async (id, option) => {
    try {
        const poll = await Poll.findById(id)
        if (!poll) {
            throw new Error("Poll not found");
        }
        const votes = poll.votes
        votes.map((vote) => {
            if (vote.option === option) {
                if (vote.count <= 0) {
                    return { ...vote, count: 0 }
                }
                return { ...vote, count: vote.count - 1 }
            } else return
        })
    } catch (error) {

    }
}