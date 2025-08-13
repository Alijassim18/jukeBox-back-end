const Track=require('../models/track')

async function createTrack(req, res) {
    console.log('You are in create page controller')

    try {
        const createdTrack = await Track.create(req.body)
        res.status(201).json(createdTrack)
    } catch (err) {
        console.log(err)
        res.status(500).json({ error: err.message })
    }
}
async function TrackIndex(req, res) {
    try {
        const allTracks = await Track.find()
        if (allTracks) {
            res.status(200).json(allTracks)
        } else {
            res.sendStatus(204)
        }
    } catch (err) {
        console.log(err)
    }
}

async function showTracks(req, res) {
    try {
        const Tracks = await Track.findById(req.params.id)
        if (Tracks) {
            res.status(200).json(Tracks)
        } else {
            res.sendStatus(404)
        }
    } catch (err) {
        res.status(500).json({ error: err.message })

    }
}

async function deleteTrack(req, res) {
    try {
        const Tracks = await Track.findByIdAndDelete(req.params.id)

        if (Tracks) {
            res.status(200).json(Tracks)
        } else {
            res.sendStatus(404)
        }
    } catch (err) {
        res.status(500).json({ error: err.message })
    }


}

async function updateTrack(req, res) {
    try {
    const Tracks=await Track.findByIdAndUpdate(req.params.id, req.body, {new: true})
    if (Tracks) {
            res.status(200).json(Tracks)
        } else {
            res.sendStatus(404)
        }
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

module.exports = {
    createTrack,
    TrackIndex,
    showTracks,
    deleteTrack,
    updateTrack
}