import React from "react";
import { motion } from "framer-motion";

export default function CompanyCard({ company }) {
  return (
    <motion.article
      whileHover={{ scale: 1.05, translateY: -6 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 220, damping: 15 }}
      className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-xl 
                 transition-all duration-300 cursor-pointer">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800">{company.name}</h2>

        {/* Circle Icon */}
        <div
          className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 
                        rounded-full flex items-center justify-center 
                        text-white font-bold shadow-md">
          {company.name.charAt(0)}
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-1">
        {company.industry} • {company.location}
      </p>

      <div className="mt-5 space-y-2 text-sm text-gray-700">
        <p className="flex justify-between">
          <span className="font-medium text-gray-600">Employees:</span>
          <span>{company.employees.toLocaleString()}</span>
        </p>

        <p className="flex justify-between">
          <span className="font-medium text-gray-600">Founded:</span>
          <span>{company.founded}</span>
        </p>
      </div>
    </motion.article>
  );
}
