const fs = require('fs').promises;

const MergeFile = async () => {

    try{
    const data1 = await fs.readFile("input1.txt", "utf-8")
    const data2 = await fs.readFile("input2.txt", "utf-8")
    const data3 = await fs.readFile("input3.txt", "utf-8")

    const all = data1 + "\n" + data2 + "\n" + data3;

    await fs.writeFile("output.txt", all);
    console.log("file merged successfully");
    } 
    catch (error)
    {
        console.log("error", error);
    }
}
MergeFile();