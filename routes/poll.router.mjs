import { Router } from "express";
import { createPoll, getPollById, getPolls, registerPoll } from "../controller/poll.controller.mjs";

const router = Router()

router.get('/', getPolls);

router.get('/:id', getPollById);

router.post('/', createPoll);

router.patch('/:id/register', registerPoll);


export default router;