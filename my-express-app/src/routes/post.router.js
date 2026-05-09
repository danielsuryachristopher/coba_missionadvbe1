const express = require ("express");

const router = express.Router(); // buat endpoint

const { 
    index,
    create,
    getById, 
    deleteIndex, 
    deleteGetById, 
    updateIndex, 
    updateGetById, 
    putIndex, 
    putGetById} 
    = require ("../controllers/post.controller.js");

router.get ("/course", index);
router.get ("/course/:id", getById);

router.post ("/course", create);

router.delete ("/course", deleteIndex);
router.delete ("/course/:id", deleteGetById);

router.patch ("/course", updateIndex);
router.patch ("/course/:id", updateGetById);

router.put ("/course", putIndex);
router.put ("/course/:id", putGetById);

module.exports = router;