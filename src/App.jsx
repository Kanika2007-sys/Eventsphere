import { BrowserRouter, Routes, Route } from "react-router-dom";

import TicketBooking from "./pages/TicketBooking";
import TicketSuccess from "./pages/TicketSuccess";
import MyTickets from "./pages/MyTickets";
import Review from "./pages/Review";
import Events from "./pages/Events";
import { CreateEvent } from "./pages/CreateEvent";
import { Dashboard } from "./pages/Dashboard";
import {AITools} from "./pages/AITools";
import { ManageEvents } from "./pages/ManageEvents";
import { AdminLayout } from "./components/layout/AdminLayout";
import { TicketManagement } from "./pages/TicketManagement";
import { CouponManagement } from "./pages/CouponManagement";
import { AttendeeManagement } from "./pages/AttendeeManagement";
import {QRCheckIn} from "./pages/QRCheckIn";
import {Ratings} from "./pages/Ratings";
import CategoriesPage from "./pages/CategoriesPage";
import WishlistPage from "./pages/WishlistPage";
import {Settings} from "./pages/Settings";
import AIPersonalisationPage from "./pages/AIPersonalisationPage";
import {RefundRequests} from "./pages/RefundRequests";
import RoleSelectionPage from "./pages/RoleSelectionPage";
import CreatorSignupPage from "./pages/CreatorSignupPage";
import CreatorLoginPage from "./pages/CreatorLoginPage";
import AttendeeSignupPage from "./pages/AttendeeSignupPage";
import AttendeeLoginPage from "./pages/AttendeeLoginPage";
function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/ticket-booking"
          element={<TicketBooking />}
        />
       

        <Route
          path="/success"
          element={<TicketSuccess />}
        />
        <Route
  path="/tickets"
  element={<MyTickets />}
/>
<Route
  path="/categories"
  element={<CategoriesPage />}
/>

<Route
  path="/review"
  element={<Review />}
/>
<Route path="/events" element={<Events />} />
<Route path="/ai" element={<AIPersonalisationPage />} />
<Route path="/wishlist" element={<WishlistPage />} />
<Route path="/" element={<RoleSelectionPage />} />
<Route path="/creator-signup" element={<CreatorSignupPage />} />
<Route path="/creator-login" element={<CreatorLoginPage />} />
<Route path="/attendee-signup" element={<AttendeeSignupPage />} />
<Route path="/attendee-login" element={<AttendeeLoginPage />} />

<Route element={<AdminLayout />}>

  <Route
    path="/dashboard"
    element={<Dashboard />}
  />
  

  <Route
    path="/create-event"
    element={<CreateEvent />}
  />
   <Route path="/ai-tools" element={<AITools />} />
    <Route path="/manage-events" element={<ManageEvents />} />
    <Route path="/ticket-management" element={<TicketManagement />} />
    <Route path="/coupons" element={<CouponManagement />} />
    <Route path="/attendee" element={<AttendeeManagement />} />
    <Route path="/check-in" element={<QRCheckIn />} />
    <Route path="/refunds" element={<RefundRequests/>} />
    <Route path="/ratings" element={<Ratings/>}
/>
<Route path="/settings" element={<Settings/>}/>

  </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;