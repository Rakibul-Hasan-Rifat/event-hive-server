interface IBooking {
  id: number;
  event_id: number;
  attendee_id: number;
  tickets_booked: number;
  total_price: number;
  status: TBookingStatus;
  created_at: Date;
  updated_at: Date;
}

export default IBooking;

export type TBookingStatus = "confirmed" | "cancelled";
