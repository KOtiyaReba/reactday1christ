import React from 'react'

const TableData = () => {
  return (
    <div>
        <table className='w-full'>
            <thead>
                <tr className='bg-gray-800 text-white'>
                    <th className='p-3'>Name</th>
                    <th className='p-3'>Place</th>
                    <th className='p-3'>Age</th>
                </tr>
            </thead>
            <tbody>
                <tr className='border-b hover:bg-yellow-100'>
                    <td className='p-3'>Bella</td>
                    <td className='p-3'>EKM</td>
                    <td className='p-3'>12</td>
                </tr>
            </tbody>
        </table>
    </div>
  )
}

export default TableData
