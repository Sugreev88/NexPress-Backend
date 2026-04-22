import { STATUS, USER_ROLES } from "../../constants/index.js";
import { userRepository } from "./user.repository.js";
import { doctorProfileRepository } from "./doctor/doctor-profile.repository.js";
import { driverProfileRepository } from "./driver/driver-profile.repository.js";
import { pharmacyRepository } from "./pharmacy/pharmacy-profile.repository.js";
import { ThrowError } from "../../error/errorHandler.js";
import { fetchSubCategoryDetails } from "../vehicle-sub-category/vehicle-sub-category.service.js";

//--update profile--//
export const updateProfile = async (data) => {
  const { role } = data;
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
  const { vehicleSubCategoryId, vehicleCategoryId } = carInfo;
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
    if (step === 3) {
      const subCategoryDetails = await fetchSubCategoryDetails({
        subCategoryId: vehicleSubCategoryId,
        categoryId: vehicleCategoryId,
      });
      if (!subCategoryDetails) ThrowError(`invalid_sub_cat_id`);
    }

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

    //mark profile setup as complete
    if (step === 3) {
      await markProfileSetupComplete({ userId });
    }
  }
  return updatedDetails;
};

//--mark profile setup as complete--//
const markProfileSetupComplete = async ({ userId }) => {
  const filter = { _id: userId };
  const dataToAdd = { profileSetupStatus: STATUS.TRUE };
  await userRepository.updateOne({
    filter: filter,
    data: dataToAdd,
  });
  return;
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

//--update user online status--//
export const updateUserOnlineStatus = async (data) => {
  const { role } = data;
  let updatedDetails;
  switch (role) {
    case USER_ROLES.DOCTOR:
      updatedDetails = await updateDoctorOnlineStatus(data);
      break;
    case USER_ROLES.DRIVER:
      updatedDetails = await updateDriverOnlineStatus(data);
      break;
  }
  return updatedDetails;
};

//--update doctor online status--//
export const updateDoctorOnlineStatus = async (data) => {
  const { userId, onlineStatus } = data;
  const filter = { _id: userId };
  const dataToUpdate = { onlineStatus };

  //check profile completion status
  const profileSetupStaus = await profileCompletionStatus({ userId });
  if (!profileSetupStaus) ThrowError(`profile_setup_incomplete_for_online`);

  return await userRepository.updateUser({ filter, data: dataToUpdate });
};

//--update driver online status--//
export const updateDriverOnlineStatus = async (data) => {
  const { userId, onlineStatus } = data;
  const filter = { _id: userId };
  const dataToUpdate = { onlineStatus };

  //check profile completion status
  const profileSetupStaus = await profileCompletionStatus({ userId });
  if (!profileSetupStaus) ThrowError(`profile_setup_incomplete_for_online`);

  return await userRepository.updateUser({ filter, data: dataToUpdate });
};

//--find profile setup status--//
const profileCompletionStatus = async ({ userId }) => {
  const userDetails = await userRepository.findUser({
    filter: { _id: userId },
    projection: { profileSetupStatus: 1 },
  });
  return userDetails?.profileSetupStatus;
};

//--update socket id--//
export const updateSocketConnectionId = async ({ userId, socketId }) => {
  const filter = { _id: userId };
  await userRepository.updateUser({ filter, data: { socketId: socketId } });
  return;
};

//--update user location--//
export const updateUserLocation = async (data) => {
  const { latitude, longitude, userId } = data;
  const pinpoint = {
    type: "Point",
    coordinates: [longitude, latitude],
  };
  const filter = { _id: userId };
  const dataToUpdate = { latitude, longitude, pinpoint };
  return await userRepository.updateUser({ filter, data: dataToUpdate });
};
