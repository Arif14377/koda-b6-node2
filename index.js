import moment from 'moment'

const getDate = moment("23/11/2026", "DD/MM/YYYY").format("DD-MM-YYYY")

function convertDateFormat(dateInput) {
    const dateFormat = "DD/MM/YYYY"
    const input = moment(dateInput, dateFormat)
    const convert = input.format("DD-MM-YYYY")

    if(input.isValid()) {
        return convert
    } else {
        console.log("format input tidak sesuai.")
    }
}

console.log(convertDateFormat("23-04-2003"))