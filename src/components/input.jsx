export default function Input({ label, type = "text", onChange, value, placeholder, name }) {
    return (
        <div className="mb-4">
            {label && <label className="block text-gray-700 text-sm font-semibold mb-2">{label}</label>}
            <input 
                type={type} 
                onChange={onChange} 
                value={value} 
                placeholder={placeholder}
                name={name}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
            />
        </div>
    )
}

