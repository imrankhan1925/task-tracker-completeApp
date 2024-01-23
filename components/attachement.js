import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import add2 from '../public/icons/add.svg'
import fileImage from '../public/icons/file.svg'
import cross from '../public/icons/cross.svg'
import { deleteurls } from '@/lib/actions/attachment.action';
import { deleteAttachement } from '@/lib/actions/user.actions';

const FileAttachment = ({ setAllBody, setAllName, add, allAttachments = null,setAllAttachment=null,readOnly=null }) => {
    const [files, setFiles] = useState([]);
    const fileInputRef = React.createRef();
    const [allBodies, setAllBodies] = useState([]);
    const [allFileNames, setAllFileNames] = useState([]);
    // const handleFileInputChange = (e) => {
    //     const selectedFiles = e.target.files;
    //     const newFiles = [];

    //     for (let i = 0; i < selectedFiles.length; i++) {
    //         newFiles.push({
    //             name: selectedFiles[i].name,
    //             size: selectedFiles[i].size,
    //         });
    //     }

    //     setFiles((prevFiles) => [...prevFiles, ...newFiles]);
    // };

    // const handleRemoveFile = (index) => {
    //     const updatedFiles = [...files];
    //     updatedFiles.splice(index, 1);
    //     setFiles(updatedFiles);
    // };
    const handleFileInputChange = (e) => {
        const selectedFiles = e.target.files;
        const newFiles = [];

        for (let i = 0; i < selectedFiles.length; i++) {
            const file = selectedFiles[i];
            const fileObject = {
                name: file.name,
                size: file.size,
                path: URL.createObjectURL(file), // Store the file path
            };
            newFiles.push(fileObject);
        }

        setFiles((prevFiles) => [...prevFiles, ...newFiles]);
    };

    const handleRemoveFile = (index) => {
        const updatedFiles = [...allBodies];
        updatedFiles.splice(index, 1);
        setAllBodies(updatedFiles);
        const updatedName = [...allFileNames];
        updatedName.splice(index, 1);
        setAllFileNames(updatedName);
    };

    function setsize(filesize) {
        let m = "";
        if (((filesize / (1024 * 1024)).toFixed(2)) > 0) {
           // //(((filesize / (1024 * 1024)).toFixed(2)))
            m = ((filesize / (1024 * 1024)).toFixed(2));
            m += 'MB';

        }
        else if (((filesize / (1024)).toFixed(2)) > 0) {
            m = ((filesize / (1024)).toFixed(2));
            m += 'KB';

        }
        else {
            m = ((filesize).toFixed(2));
            m += 'BYTES';
        }
        return m;
    }
    const inputFileRef = useRef(null);
    const [blob, setBlob] = useState(null);
    const handleFileClick = (file) => {
        window.open(`path/to/your/api/endpoint/${file.name}`, '_blank');
    };

    async function addData() {
        var urls = [];
        var names = [];
        for (var i = 0; i < allFileNames.length; i++) {

            const response = await fetch(
                `/api2/avater/upload?filename=${allFileNames[i]}`,
                {
                    method: 'POST',
                    body: allBodies[i],
                },
            );
            const newBlob = (await response.json());
            setBlob(newBlob);
            urls.push(newBlob);
            //(newBlob);
        }
        setAllBody(urls);
        setAllName(allFileNames);
    }
    function handleFileChange(event) {
        const files = event.target.files;
        if (files.length > 0) {
            const fileNames = Array.from(files).map(file => file.name);
            setAllBodies(prev => [...prev, ...files]);
            setAllFileNames(prev => [...prev, ...fileNames]);
            //("File names are ", fileNames);
            //("All file names ", allFileNames);
            //("All bodies are ", allBodies);

        }
    }
    useEffect(() => {
        //("All file names ", allFileNames);
        //("All bodies are ", allBodies);
        setAllBody(allBodies);
        setAllName(allFileNames);
        // Perform any other actions based on the updated states here
    }, [allFileNames, allBodies]);
    const [count, setcount] = useState(0);
    useEffect(() => {
        if (add && count < 1) {
            // addData();
            setAllBody(setAllBodies);
            setAllName(allFileNames);
            setcount(4);
            //("all bodies are setted");
        }
    }, [add])
async function handleRemoveAttachment(index)
{
    const updatedFiles = [...allAttachments];
        updatedFiles.splice(index, 1);
        setAllAttachment(updatedFiles);
    await deleteurls(allAttachments[index].srcUrl);
    await deleteAttachement(allAttachments[index].attId);
}
    return (
        <div >
            <h2 className="text-lg font-semibold max-md:text-base">Attachments</h2>
            <div className="flex flex-row flex-wrap gap-3 ">
                {/* <input
                    type="file"
                    ref={fileInputRef}
                    multiple
                    className="hidden"
                    onChange={handleFileInputChange}
                /> */}
                <form>
                    <input name="file" ref={fileInputRef} type="file"
                        onChange={handleFileChange} multiple required
                        className="hidden"

                    />
                    {/* <button type="submit">Upload</button> */}
                </form>


                {allBodies.map((file, index) => (
                    <div key={index} className="relative flex flex-row  bg-white rounded  pr-4 gap-2  flex-wrap cursor-pointer" >
                        <div className=' flex justify-center w-6'>
                            <Image style={{width:'auto', height:'100%'}} src={fileImage} width={23} height={23} alt='file' />
                        </div>
                        <div onClick={() => window.open(URL.createObjectURL(file), '_blank')} className="flex flex-col  max-w-[83%] overflow-wrap-break-word" style={{ overflowWrap: 'break-word' }}>

                            <p className='font-normal text-sm pr-2'>  {file.name} </p>
                            <p className='font-normal text-[10px]'>{setsize(file.size)}
                            </p>
                        </div>
                      {readOnly === null &&  <span
                            className="flex  cursor-pointer justify-start w-2 absolute right-2 top-2"
                            onClick={() => handleRemoveFile(index)}>
                            <Image style={{width:'auto', height:'100%'}} src={cross} width={7} height={7} alt='X' />

                        </span>}
                    </div>
                ))}
                {allAttachments != null && allAttachments.map((file, index) => (
                    <div key={index} className="relative flex flex-row  bg-white rounded  pr-4 gap-2  flex-wrap cursor-pointer" >
                        <div className=' flex justify-center w-6'>
                            <Image style={{width:'auto', height:'100%'}} src={fileImage} width={23} height={23} alt='file' />
                        </div>
                        <div onClick={() => window.open(file.srcUrl, '_blank')} className="flex flex-col  max-w-[83%] overflow-wrap-break-word" style={{ overflowWrap: 'break-word' }}>

                            <p className='font-normal text-sm pr-2'>  {file.name} </p>
                        </div>
                      {readOnly ===null &&  <span
                            className="flex  cursor-pointer justify-start w-2 absolute right-2 top-2"
                            onClick={() => handleRemoveAttachment(index)}>
                            <Image style={{width:'auto', height:'100%'}} src={cross} width={7} height={7} alt='X' />

                        </span>}
                    </div>
                ))}
              {         readOnly === null &&    <span
                    className="bg-white cursor-pointer text-white p-2 h-fit rounded-xl"
                    onClick={() => fileInputRef.current.click()}
                >
        
 <Image src={add2} width={28} height={28} alt='add' />
             </span>}
            </div>
            {add && <div >Files uploading...</div>}
        </div>
    );
};

export default FileAttachment;

