const express=require('express')
const router=express.Router()
const trackController= require('../controllers/Track')

router.post('/new' ,trackController.createTrack)
router.get('/',trackController.TrackIndex)
router.get('/:id',trackController.showTracks)
router.delete('/:id',trackController.deleteTrack)
router.put('/:id',trackController.updateTrack)

module.exports=router

