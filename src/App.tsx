import { Router, Route } from '@solidjs/router'
import { AppProvider } from './lib/store'
import Layout from './components/Layout'
import Home from './routes/Home'
import Events from './routes/Events'
import EventDetail from './routes/EventDetail'
import Friends from './routes/Friends'
import CalendarRoute from './routes/Calendar'
import Profile from './routes/Profile'
import NotFound from './routes/NotFound'

export default function App() {
  return (
    <AppProvider>
      <Router root={Layout}>
        <Route path="/" component={Home} />
        <Route path="/events" component={Events} />
        <Route path="/event/:id" component={EventDetail} />
        <Route path="/friends" component={Friends} />
        <Route path="/calendar" component={CalendarRoute} />
        <Route path="/me" component={Profile} />
        <Route path="/u/:id" component={Profile} />
        <Route path="*" component={NotFound} />
      </Router>
    </AppProvider>
  )
}
