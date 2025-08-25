import mongoose from "mongoose";

const databaseStatusModel = new mongoose.Schema({

    totalContacts: Number,
    totalCompanies: Number,
    totalIncoming: Number,
    totalOutgoings: Number,
    totalTasks: Number,
    totalSchedule: Number,
    totalDocuments: Number,
    totalWhataspp: Number,
    totalAiProcesses: Number,
    LastSunc: Date,
    Storageused: String,
    DatabaseHealth: String
}, { timestamps: true });

const DatabaseStatus = mongoose.model("databaseStatus", databaseStatusModel);
export default DatabaseStatus;