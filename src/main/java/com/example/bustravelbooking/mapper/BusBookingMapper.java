
package com.example.bustravelbooking.mapper;

import com.example.bustravelbooking.dto.BusBookingDTO;
import com.example.bustravelbooking.entity.BusBooking;

public class BusBookingMapper {

    // Entity to DTO
    public static BusBookingDTO toDTO(BusBooking booking) {

        if (booking == null) {
            return null;
        }

        BusBookingDTO dto = new BusBookingDTO();

        dto.setBookingId(booking.getBookingId());
        dto.setPassengerName(booking.getPassengerName());
        dto.setBusNumber(booking.getBusNumber());
        dto.setBusType(booking.getBusType());
        dto.setSource(booking.getSource());
        dto.setDestination(booking.getDestination());
        dto.setTravelDate(booking.getTravelDate());
        dto.setSeatNumber(booking.getSeatNumber());
        dto.setTicketFare(booking.getTicketFare());
        dto.setBookingCreatedAt(booking.getBookingCreatedAt());
        dto.setStatus(booking.getStatus());

        return dto;
    }

    // DTO to Entity
    public static BusBooking toEntity(BusBookingDTO dto) {

        if (dto == null) {
            return null;
        }

        BusBooking booking = new BusBooking();

        booking.setBookingId(dto.getBookingId());
        booking.setPassengerName(dto.getPassengerName());
        booking.setBusNumber(dto.getBusNumber());
        booking.setBusType(dto.getBusType());
        booking.setSource(dto.getSource());
        booking.setDestination(dto.getDestination());
        booking.setTravelDate(dto.getTravelDate());
        booking.setSeatNumber(dto.getSeatNumber());
        booking.setTicketFare(dto.getTicketFare());
        booking.setBookingCreatedAt(dto.getBookingCreatedAt());
        booking.setStatus(dto.getStatus());

        return booking;
    }
}
