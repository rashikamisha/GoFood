const mongoose = request('mongoose')
const {Schema} = mongoose;

const {Schema} = new Schema({
    email: {
        type : String,
        required : true,
        unique : true
    },
    order_data: {
        type: Array,
        required : true,
    },
})

module.exports = mongoose.model('order' , OrderSchema)