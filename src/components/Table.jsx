import React from 'react'
import { useFormState } from 'react-dom';

const tableHeading = [
    {
        colName:"Avatar",
        icon:"👤",
    },
    {
        colName:"Name",
        icon:"🚀",
    },
    {
        colName:"Status",
        icon:"✅",
    },

];
const tableData = [
    {
        avatar:"https://cdn3.vectorstock.com/i/1000x1000/26/12/avatar-contact-media-vector-37892612.jpg",
        name:"alice",
        status:"active",
    },
    {
        avatar:"https://cdn3.vectorstock.com/i/1000x1000/26/12/avatar-contact-media-vector-37892612.jpg",
        name:"bob",
        status:"inactive",
    }
     
]
const Table = () => {
    return(
        <div className='container mx-auto p-6'>
            <h2 className='text-2xl font-bold mb-4'>User Data</h2>
            <table className=' min-w-full border border-collapse'>
                <thead>
                    <tr>
                        {tableHeading.map((heading) => (
                            <th key={heading.colName} className='bg-gray-200 border border-gray-300 px-4 py-2'>
                               <span className="mr-1">{heading.icon}</span>
                                {heading.colName}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {tableData.map((user,index) => (
                        <tr key={index}>
                            <td className='border border-gray-300 px-4 py-2'>
                            <img height={50} width={50} src={user.avatar} alt="user avatar" />
                            </td>
                            <td className='border border-gray-300 px-4 py-2'>{user.name}</td>
                            <td className={`border border-gray-300 px-4 py-2 ${user.status == "active" ?`text-green-600`:`text-red-600`}`}>{user.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Table