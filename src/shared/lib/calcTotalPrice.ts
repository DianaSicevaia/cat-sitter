import type { Service } from "../../store/slices/servicesSlice";

export const calcTotalPrice = (services: Service[], rate: number) => {
    const totalMDL = services.reduce((acc, s) => acc + s.price, 0);
    return totalMDL * rate;
};
