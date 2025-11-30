import React, { useState } from 'react';
import Header from '@/components/Header';

const CCTVFORM= () => {
  // State for form data (simplified for demonstration)
  const [formData, setFormData] = useState({
    // Basic Details
    region: 'Kochi (KOC)',
    warehouse: 'Trichur',
    installationMonthYear: 'May & 2019',
    typeOfWarehouse: 'DEDICATED',
    hiredOwned: 'Owned',
    foodGrainNonFoodGrain: 'Non-Food Grain',
    fciNonFci: 'Non-FCI',
    remoteViewing: 'Yes',
    liveWebConfigurations: 'Yes',
    currentStatusOfLiveWebFeed: 'No',

    // Analog Camera Details
    totalAnalogCamerasInstalled: 15,
    workingAnalogCameras: 11,
    nonWorkingAnalogCameras: 4,
    domeAnalogCameras: 1,
    bulletAnalogCameras: 1,


    // IP  Camera Details
    totalIPCamerasInstalled: 15,
    workingIPCameras: 11,
    nonWorkingIPCameras: 4,
    domeIPCameras: 1,
    bulletIPCameras: 1,



    staticPublicIP: '59.92.119.99',
    stabilizerInstallation: 'No',
    
    // DVR Details
    dvrMakeModel: 'DAHUA & DH-XVR4B16',
    dvrSerialNo: '5FC8B077PA507772',
    dvrUserID: 'admin',
    dvrPassword: '1234',

    // Router/Modem Details
    routerModemMakeModel: 'HUAWEI',
    routerModemSerialNo: '48575445E42AC9F',
    routerModemUserID: 'adminGPON',
    routerModemPassword: 'ALC#FGU',

    // Technology/Vendor
    technologyBased: 'Analog',
    vendorName: 'M/s BECIL',
    make: 'CP PLUS',
    model: 'DOME:CP-GTC-T24R5-V3, BULLET : CP-VAC-D20L2',
    
    // Additional Comments
    comments: 'Current DVR is getting Dripped due to Shorting of the Power Cables and has not identified by the currently engaged Vendor M.S. Supertronics. Mail received from WH. Order of the Vendor as the vendor is not satisfactorily done the works.',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    // Add your form submission logic here (e.g., API call)
  };

  // Helper component for styled text input
  const LabeledInput = ({ label, name, value, type = 'text', readOnly = false }) => (
    <div className="flex flex-col">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <input
        type={type}
        name={name}
        id={name}
        value={value}
        onChange={handleChange}
        readOnly={readOnly}
        className={`w-full p-2 border rounded-md text-sm transition duration-150 ease-in-out ${
          readOnly 
            ? 'bg-gray-100 border-gray-300 text-gray-500 cursor-not-allowed' 
            : 'bg-white border-gray-300 focus:border-blue-500 focus:ring-blue-500'
        }`}
      />
    </div>
  );

  // Helper component for radio buttons (simplified as a Select for better UI)
  const LabeledSelect = ({ label, name, value, options }) => (
    <div className="flex flex-col">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <select
        name={name}
        id={name}
        value={value}
        onChange={handleChange}
        className="w-full p-2 border border-gray-300 bg-white rounded-md text-sm focus:border-blue-500 focus:ring-blue-500"
      >
        {options.map(option => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );

  // Helper component for Radio/Toggle Group
  const RadioGroup = ({ label, name, value, options }) => (
    <div className="flex flex-col">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <div className="flex space-x-4 p-2 bg-gray-50 border border-gray-300 rounded-md">
        {options.map((option) => (
          <label key={option} className="flex items-center text-sm">
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={handleChange}
              className="form-radio h-4 w-4 text-blue-600 transition duration-150 ease-in-out"
            />
            <span className="ml-2">{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
  
  // Helper component for Section Header
  const SectionHeader = ({ title }) => (
    <div className="mb-4 mt-6 border-b pb-2">
      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
   
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-lg p-6 sm:p-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 border-b pb-3">
          <span role="img" aria-label="cctv-icon" className="mr-2">🎥</span> CCTV Details
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* --- Basic Details --- */}
          <SectionHeader title="📍 Warehouse & Installation Details" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <LabeledInput label="Region" name="region" value={formData.region} readOnly />
            <LabeledInput label="Warehouse" name="warehouse" value={formData.warehouse} readOnly />
            <LabeledInput label="Month & Year of Installation" name="installationMonthYear" value={formData.installationMonthYear} readOnly />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <RadioGroup 
              label="Type of Warehouse" 
              name="typeOfWarehouse" 
              value={formData.typeOfWarehouse} 
              options={['DEDICATED', 'BUFFER']} 
            />
            <RadioGroup 
              label="Hired/Owned" 
              name="hiredOwned" 
              value={formData.hiredOwned} 
              options={['Hired', 'Owned']} 
            />
            <RadioGroup 
              label="Food Grain/Non-Food Grain" 
              name="foodGrainNonFoodGrain" 
              value={formData.foodGrainNonFoodGrain} 
              options={['Food Grain', 'Non-Food Grain']} 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
            <RadioGroup 
              label="Status of Remote Viewing" 
              name="remoteViewing" 
              value={formData.remoteViewing} 
              options={['Yes', 'No']} 
            />
            <RadioGroup 
              label="Status of Live Web Configurations" 
              name="liveWebConfigurations" 
              value={formData.liveWebConfigurations} 
              options={['Yes', 'No']} 
            />
            <RadioGroup 
              label="Current Status of Live Web Feed" 
              name="currentStatusOfLiveWebFeed" 
              value={formData.currentStatusOfLiveWebFeed} 
              options={['Yes', 'No']} 
            />
            <RadioGroup 
              label="FCI/Non-FCI" 
              name="fciNonFci" 
              value={formData.fciNonFci} 
              options={['FCI', 'Non-FCI']} 
            />
          </div>

          {/* --- Analog Camera Details  --- */}
        <SectionHeader title="📸 Analog Cameras Details (Numbers)" />

<div className="grid grid-cols-2 md:grid-cols-5 gap-5 items-end">
    <LabeledInput label="Total Cameras Installed" name="totalAnalogCamerasInstalled" value={formData.totalAnalogCamerasInstalled} type="number" />
    <LabeledInput label="Working Cameras" name="workingAnalogCameras" value={formData.workingAnalogCameras} type="number" />
    <LabeledInput label="Non Working Cameras" name="nonWorkingAnalogCameras" value={formData.nonWorkingAnalogCameras} type="number" />
    <LabeledInput label="Dome Cameras" name="domeAnalogCameras" value={formData.domeAnalogCameras} type="number" />
    {/* CORRECTION: Ensure correct calculation based on Analog-specific state */}
    <LabeledInput 
        label="Bullet Cameras" 
        name="bulletAnalogCameras" 
        value={formData.totalAnalogCamerasInstalled - formData.domeAnalogCameras} 
        type="number" 
        readOnly 
    />
</div>


<SectionHeader title="📸 IP Cameras Details (Numbers)" />

<div className="grid grid-cols-2 md:grid-cols-5 gap-5 items-end">
    <LabeledInput label="Total Cameras Installed" name="totalIPCamerasInstalled" value={formData.totalIPCamerasInstalled} type="number" />
    <LabeledInput label="Working Cameras" name="workingIPCameras" value={formData.workingIPCameras} type="number" />
    <LabeledInput label="Non Working Cameras" name="nonWorkingIPCameras" value={formData.nonWorkingIPCameras} type="number" />
    <LabeledInput label="Dome Cameras" name="domeIPCameras" value={formData.domeIPCameras} type="number" />
    {/* CORRECTION: Ensure correct calculation based on IP-specific state */}
    <LabeledInput 
        label="Bullet Cameras" 
        name="bulletIPCameras" 
        value={formData.totalIPCamerasInstalled - formData.domeIPCameras} 
        type="number" 
        readOnly 
    />
</div>



          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <LabeledInput label="Static Public IP" name="staticPublicIP" value={formData.staticPublicIP} />
            <LabeledSelect 
              label="Status of Stabilizer/Voltage Controller Installation" 
              name="stabilizerInstallation" 
              value={formData.stabilizerInstallation} 
              options={['Yes', 'No']} 
            />
          </div>

          {/* --- Additional Comments --- */}
          <SectionHeader title="📝 Additional Comments/Remarks" />
          <div className="flex flex-col">
            <label htmlFor="comments" className="block text-sm font-medium text-gray-700 mb-1">
              Comments
            </label>
            <textarea
              name="comments"
              id="comments"
              rows="4"
              value={formData.comments}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-md text-sm bg-gray-50 focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          {/* --- DVR Details --- */}
          <SectionHeader title="💾 DVR Details" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
            <LabeledInput label="DVR Make & Model" name="dvrMakeModel" value={formData.dvrMakeModel} />
            <LabeledInput label="DVR Serial No." name="dvrSerialNo" value={formData.dvrSerialNo} />
            <LabeledInput label="DVR User ID" name="dvrUserID" value={formData.dvrUserID} />
            <LabeledInput label="DVR Password" name="dvrPassword" value={formData.dvrPassword} type="password" />
          </div>

          {/* --- Router/Modem Details --- */}
          <SectionHeader title="📶 Router/Modem Details" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
            <LabeledInput label="Router/Modem Make & Model" name="routerModemMakeModel" value={formData.routerModemMakeModel} />
            <LabeledInput label="Router/Modem Serial No." name="routerModemSerialNo" value={formData.routerModemSerialNo} />
            <LabeledInput label="Router/Modem User ID" name="routerModemUserID" value={formData.routerModemUserID} />
            <LabeledInput label="Router/Modem Password" name="routerModemPassword" value={formData.routerModemPassword} type="password" />
          </div>

          {/* --- Technology Details --- */}
          <SectionHeader title="💻 Technology & Vendor Details" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
            <LabeledInput label="Technology Based" name="technologyBased" value={formData.technologyBased} />
            <LabeledInput label="Vendor Name" name="vendorName" value={formData.vendorName} />
            <LabeledInput label="Make" name="make" value={formData.make} />
            <LabeledInput label="Model" name="model" value={formData.model} />
          </div>
          
          {/* --- Submit Button --- */}
          <div className="flex justify-end space-x-4 pt-6 border-t mt-8">
            <button
              type="button"
              onClick={() => console.log('Go to List clicked')}
              className="px-6 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition duration-150 ease-in-out"
            >
              Go To List
            </button>
            <button
              type="submit"
              className="px-6 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150 ease-in-out shadow-lg"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CCTVFORM;