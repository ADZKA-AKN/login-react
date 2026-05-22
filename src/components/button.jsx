export default function Button({children, type, onClick}) {
    return (

        <button type={type} onClick={onClick} className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition duration-200 transform hover:scale-105">
            {children}
        </button>
    )
}