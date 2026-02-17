import List "mo:core/List";
import Iter "mo:core/Iter";

actor {
  type BookingRequest = {
    name : Text;
    email : Text;
    preferredTime : Text;
  };

  let bookingRequests = List.empty<BookingRequest>();

  public shared ({ caller }) func createBookingRequest(name : Text, email : Text, preferredTime : Text) : async () {
    let newBooking : BookingRequest = {
      name;
      email;
      preferredTime;
    };
    bookingRequests.add(newBooking);
  };

  public query ({ caller }) func getBookingRequests() : async [BookingRequest] {
    bookingRequests.values().toArray();
  };
};
