import Array "mo:core/Array";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";

actor {
  type Inquiry = {
    name : Text;
    phone : Text;
    email : Text;
    message : Text;
  };

  let inquiries = Map.empty<Text, Inquiry>();

  public shared ({ caller }) func addInquiry(id : Text, name : Text, phone : Text, email : Text, message : Text) : async () {
    if (inquiries.containsKey(id)) {
      Runtime.trap("An inquiry with this ID already exists.");
    };
    let inquiry : Inquiry = {
      name;
      phone;
      email;
      message;
    };
    inquiries.add(id, inquiry);
  };

  public query ({ caller }) func getInquiry(id : Text) : async Inquiry {
    switch (inquiries.get(id)) {
      case (null) { Runtime.trap("Inquiry does not exist") };
      case (?inquiry) { inquiry };
    };
  };

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    inquiries.values().toArray();
  };

  public query ({ caller }) func findInquiries(searchText : Text) : async [Inquiry] {
    inquiries.filter(func(_k, inquiry) { isMatching(inquiry, searchText) }).values().toArray();
  };

  func isMatching(inquiry : Inquiry, searchText : Text) : Bool {
    inquiry.name.toLower().contains(#text(searchText.toLower())) or
    inquiry.phone.toLower().contains(#text(searchText.toLower())) or
    inquiry.email.toLower().contains(#text(searchText.toLower())) or
    inquiry.message.toLower().contains(#text(searchText.toLower()));
  };
};
