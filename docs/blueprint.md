# **App Name**: WattWise

## Core Features:

- Home Layout: Interactive floor plan creation using a container with divs, allowing users to visually represent their home's layout and define individual rooms.
- Appliance Input: Form to input appliance details: usage hours and power consumption (watts), which are then used to calculate daily/monthly energy consumption.
- Tariff Control Tool: User control to adjust the energy tariff (price per kilowatt-hour), that will be factored into the total cost calculation. The LLM will choose if or when to use the tariff to update cost outputs.
- Consumption Dashboard: Visual dashboard displaying energy consumption and costs broken down by individual appliance and by room.
- Total Cost Display: Prominently display the total monthly energy cost, based on entered tariffs, calculated from individual appliances usages.
- Data Persistence: Use local browser storage (e.g., localStorage) to save the home layout, appliance data, and tariff information, ensuring data is persistent across user sessions.

## Style Guidelines:

- Primary color: Deep Indigo (#6666FF), evoking feelings of stability, intelligence, and technological sophistication.
- Background color: Light Grayish-Blue (#E0E5F2), a calming backdrop to improve readability.
- Accent color: Electric Blue (#7DF9FF), used to highlight key interactive elements and data points.
- Body and headline font: 'Inter', a sans-serif with a modern and neutral design.
- Use clean, minimalist icons to represent different appliances and data categories, improving clarity.
- Prioritize a clean and organized layout, ensuring data is presented in a digestible and visually appealing manner. Utilize whitespace effectively.
- Subtle animations, like a progress bar filling as consumption data loads, will improve user experience without being distracting.