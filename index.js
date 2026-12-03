
import fs from "fs/promises";
import path from "path";




let variable = path.dirname(import.meta.filename) ;
const dirname1 = import.meta.dirname;

const directoryiesname =path.join(dirname1,"folder_1");

//console.log(variable);



 async function createDirectory() {
    
try {
    await fs.mkdir(directoryiesname,{recursive:true})


}
catch (error) {
    console.log(error.message);
}


} 

let file1 =path.join(directoryiesname,"note.txt");


 async function createfile() {
    
try {
    await fs.writeFile(file1,"hi from node js",'utf-8') ;

}
catch (error) {
    console.log(error.message);
}


} 


let mypathi1 = path.join(directoryiesname,"note.txt");

 async function readfillle() {
    
try {
    let vari1 = await fs.readFile(mypathi1,'utf-8');
    console.log(`File reading content is`);
    console.log(vari1);
}
catch (error) {
    console.log(error.message);
}
finally{

    console.log(`promise Called`);

}

} 


let oldpathofnote = mypathi1 ;
let newpathofnote = path.join(directoryiesname,"myNote_n.txt");

//console.log(mypathi1);

async function renamefunc() {
    
try{

await fs.rename(oldpathofnote,newpathofnote);

}

catch(error3){

    console.log(error3.message);
}

}

let creatpath = import.meta.dirname;
let creatpath2 = path.join(creatpath,"folder_2","myNote_n.txt");
let readpth = path.join(import.meta.dirname ,"folder_1","myNote_n.txt");

async function name() {
    
    try{
         console.log(creatpath2);
        let a1 = await fs.readFile(readpth,'utf-8');
         console.log(`this is read ready to move \n + ${a1}`);

         await fs.writeFile(creatpath2,`${a1}`,"utf-8")
    }
    catch{}


}

//name();

async function namedell55() {
    await fs.unlink(readpth);
}

//namedell();

//namedell55();
//kan fi error al masafa


async function deletfoldeeeer(params) {
    

    await fs.rm(params, { recursive: true, force: true });

}

let pathtoflode1 =path.join( import.meta.dirname,"folder_1");
let pathtoflode2 =path.join( import.meta.dirname,"folder_2");

//deletfoldeeeer(pathtoflode1);
//deletfoldeeeer(pathtoflode2);


async function changedirname(params,para2) {
    
    try{
    await fs.rename(params,para2);
    console.log("finish renaming!");
    }
    catch{}

}


let folde1pathhh = path.join(import.meta.dirname,"folder_1");
let folde2path = path.join(import.meta.dirname , "folder_4");

let folde15pathhh = path.join(import.meta.dirname,"folder_2");
let folde166pathhh = path.join(import.meta.dirname,"folder_7");

//changedirname(folde1pathhh, folde2path);

console.log(folde1pathhh);

//changedirname(folde15pathhh,folde1pathhh);

//changedirname(folde2path,folde15pathhh);
/*
changedirname(folde15pathhh,folde1pathhh).then().catch(
    console.log(`some error here`)
);

okay cayn fi error hon  (akid lanno nafes el esm)

*/




