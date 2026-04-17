import { USER_ROLES } from "../../constants/index.js";
import { userRepository } from "./user.repository.js";
import { doctorProfileRepository } from "./doctor/doctor-profile.repository.js";
import { driverProfileRepository } from "./driver/driver-profile.repository.js";
import { pharmacyRepository } from "./pharmacy/pharmacy-profile.repository.js";

//--update profile--//
export const updateProfile = async (data) => {
  const { role, step, userId } = data;
  let updatedDetails;
  switch (role) {
    case USER_ROLES.DRIVER:
      updatedDetails = await registerDriverProfile(data);
      break;
    case USER_ROLES.DOCTOR:
      updatedDetails = await registerDoctorProfile(data);
      break;
    case USER_ROLES.PHARMACY:
      //hash password
      updatedDetails = await registerPharmacyProfile(data);
      break;
  }
  return updatedDetails;
};

//--register doctor profile--//
const registerDoctorProfile = async (data) => {
  const { step, userId, personalDetails, clinicDetails, licenseDetails } = data;
  let updatedDetails;
  if (step === 1) {
    const filter = { _id: userId };
    const dataToAdd = { ...personalDetails };
    const options = { new: true };
    updatedDetails = await userRepository.findAndUpdateUser({
      filter: filter,
      data: dataToAdd,
      options,
    });
  } else {
    const filter = { userId: userId };
    const dataToAdd = {
      licenseDetails,
      clinicDetails,
    };
    const options = { new: true, upsert: true };
    updatedDetails = await doctorProfileRepository.findAndUpdateDoctorProfile({
      filter: filter,
      data: dataToAdd,
      options,
    });
  }
  return updatedDetails;
};

//--register driver profile--//
const registerDriverProfile = async (data) => {
  const { step, userId, personalDetails, professionalInfo, carInfo } = data;
  let updatedDetails;
  if (step === 1) {
    const filter = { _id: userId };
    const dataToAdd = { ...personalDetails };
    const options = { new: true };
    updatedDetails = await userRepository.findAndUpdateUser({
      filter: filter,
      data: dataToAdd,
      options,
    });
  } else {
    const filter = { userId: userId };
    const dataToAdd = {
      carInfo,
      professionalInfo,
    };
    const options = { new: true, upsert: true };
    updatedDetails = await driverProfileRepository.findAndUpdateDriverProfile({
      filter: filter,
      data: dataToAdd,
      options,
    });
  }
  return updatedDetails;
};

//--register pharmacy profile--//
const registerPharmacyProfile = async (data) => {
  const { step, userId, personalDetails, licenseDetails, addressDetails } =
    data;
  let updatedDetails;
  if (step === 1) {
    const filter = { _id: userId };
    const dataToAdd = { ...personalDetails };
    const options = { new: true };
    updatedDetails = await userRepository.findAndUpdateUser({
      filter: filter,
      data: dataToAdd,
      options,
    });
  } else {
    const filter = { userId: userId };
    const dataToAdd = {
      addressDetails,
      licenseDetails,
    };
    const options = { new: true, upsert: true };
    updatedDetails = await pharmacyRepository.findAndUpdatePharmacy({
      filter: filter,
      data: dataToAdd,
      options,
    });
  }
  return updatedDetails;
};

//--update user onine status--//
export const updateUserOnlineStatus = async (data) => {
  const { userId, onlineStatus } = data;
  const filter = { _id: userId };
  const dataToUpdate = { onlineStatus };
  return await userRepository.updateUser({ filter, data: dataToUpdate });
};
