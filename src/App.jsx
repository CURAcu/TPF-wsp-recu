import React, { useState } from 'react'
import MessageScreen from './Screens/MessageScreen/MessageScreen'
import { Route, Routes } from 'react-router-dom'
import HomeScreen from './Screens/HomeScreen/HomeScreen'
import './styles/global.css'
import ContactListContextProvider from './Context/contactListContext'
import ContactDetailContextProvider from './Context/contactDetailContext'

function App() {

  return (
    <div>
      <ContactListContextProvider>
        <Routes>
          <Route 
            path='/' 
            element={ <HomeScreen/>}
          />
          <Route 
            element={<ContactDetailContextProvider/>}
          >
            <Route 
            path='/contacto/:id_contacto' 
            element={<MessageScreen/>}
          />
          </Route> 
        </Routes>
      </ContactListContextProvider>
    </div>
  )
}

export default App