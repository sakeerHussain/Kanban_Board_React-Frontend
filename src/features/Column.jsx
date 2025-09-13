import React from 'react'

const Column = ({title, children}) => {
  return (
    <div className='bg-gray-100 rounded-lg shadow-md p-4 w-full md:w-1/3'>
        <h2 className="text-xl font-semibold mb-4">{title}
            <div className="space-y-3">
                {children}
            </div>
        </h2>
    </div>
  );
}

export default Column