import React from "react";
import { useAppSelector } from "../store/hooks";
import { ServiceItem } from "./ServiceItem";

export const ServiceList: React.FC = () => {
  const services = useAppSelector((state) => state.services.items);

  return (
    <div className="service-list-container">
      <h3>Общее количество услуг: {services.length}</h3>
      <ul className="service-list">
        {services.map((service) => (
          <ServiceItem key={service.id} service={service} />
        ))}
      </ul>
    </div>
  );
};
